const csrfToken = document.querySelector('meta[name="csrf-token"]').getAttribute("content");

$(".editBtn").on("click", async function () {
    $("#loader_text").text("Preapring Data to Update...");
    $(".loader-container").addClass("show");
    let datas = $(this).data();
    console.log(datas);

    for (let x in datas) {

        var element = $(
            '#ajaxEditForm [name="' + x.substring(2).toLowerCase() + '"]'
        );
        if (x.substring(2).toLowerCase() == "url") {
            $("#ajaxEditForm").attr("action", datas[x]);
        } else if (
            element &&
            element.attr("name") &&
            element.attr("name").includes("_id")
        ) {
            await new Promise((resolve) => {
                element.val(datas[x]).trigger("change");
                setTimeout(() => {
                    resolve();
                }, 1000);
            });
        } else if (element && element.hasClass("select2")) {
            if (element.attr("multiple")) {
                let values = datas[x].split(",");
                element.val(values).trigger("change");
            } else {
                element.val(datas[x]).trigger("change");
            }
        } else if (element.prop("type") == "checkbox") {
            if (element.val() == datas[x]) {
                element.prop("checked", true);
            } else {
                element.prop("checked", false);
            }
        } else if (element) {
            element.val(datas[x]);
        }
    }
    $(".loader-container").removeClass("show");
});

function launchToastMessage(message, type = "success") {
    toastr.options.timeOut = 10000;
    if (type === "success") {
        toastr.success(message);
    } else {
        toastr.error(message);
    }
}

$("#updateBtn").on("click", function (e) {
    $("#loader_text").text("Please Wait Data is Updating...");
    $(".loader-container").addClass("show");
    let ajaxEditForm = document.getElementById("ajaxEditForm");
    let fd = new FormData(ajaxEditForm);
    let url = $("#ajaxEditForm").attr("action");
    let method = $("#ajaxEditForm").attr("method");
    $.ajax({
        url: url,
        method: method,
        data: fd,
        contentType: false,
        processData: false,
        success: function (data) {
            $(e.target).attr("disabled", false);
            $(".loader-container").removeClass("show");
            if (data.response) {
                launchToastMessage(data.msg);
                location.reload();
            } else if (!data.response) {
                launchToastMessage(data.msg, "error");
            }
        },
        error: function (error) {
            for (let x in error.responseJSON.errors) {
                $("#ajaxEditForm " + `#edit-${x}`).addClass("is-invalid");

                const errorElement = document.getElementById(
                    "err_" + `edit-${x}`
                );
                console.log(errorElement,x);

                if (errorElement) {
                    errorElement.innerHTML = error.responseJSON.errors[x][0];
                }
            }
            $(".loader-container").removeClass("show");
            $(e.target).attr("disabled", false);
        },
    });
});

$("#submitBtn").on("click", function (e) {
    $(e.target).attr("disabled", true);
    $("#loader_text").text("Please Wait Data is Saving...");
    $(".loader-container").addClass("show");
    let ajaxForm = document.getElementById("ajaxForm");
    let fd = new FormData(ajaxForm);
    for (const input of ajaxForm.elements) {
        if (input.type === "file") {
            if (input.files.length > 0) {
                for (const file of input.files) {
                    fd.append(input.name, file);
                }
            }
        }
    }

    let url = $("#ajaxForm").attr("action");
    let method = $("#ajaxForm").attr("method");
    $.ajax({
        url: url,
        method: method,
        data: fd,
        contentType: false,
        processData: false,
        success: function (data) {
            $(e.target).attr("disabled", false);
            $(".loader-container").removeClass("show");
            if (data.response) {
                launchToastMessage(data.msg);
                location.reload();
            } else if (!data.response) {
                launchToastMessage(data.msg, "error");
            }
        },

        error: function (error) {
            for (let x in error.responseJSON.errors) {
                if ($("#ajaxForm " + `#add-${x}`)) {
                    $("#ajaxForm " + `#add-${x}`).removeClass("is-valid");
                    $("#ajaxForm " + `#add-${x}`).addClass("is-invalid");
                    const errorElement = document.querySelector(
                        "#ajaxForm " + "#err_" + `add-${x}`
                    );
                    if (errorElement) {
                        errorElement.innerHTML =
                            error.responseJSON.errors[x][0];
                    }
                }
            }
            $(".loader-container").removeClass("show");
            $(e.target).attr("disabled", false);
        },
    });
});

async function ConfirmDestroy(event) {
    event.preventDefault();
    const confirmed = await handleDelete();

    if (confirmed) {
        event.target.submit();
    } else {
        return false;
    }
}

async function handleDelete() {
    const result = await Swal.fire({
        title: "Are you sure to Delete this Item?",
        text: "You won't be able to revert this!",
        icon: "warning",
        showCancelButton: true,
        confirmButtonColor: "#3085d6",
        cancelButtonColor: "#d33",
        confirmButtonText: "Yes!",
    });
    return result.isConfirmed;
}




async function ConfirmAccept(event) {
    event.preventDefault();
    const confirmed = await handleAccept();

    if (confirmed) {
        event.target.submit();
    } else {
        return false;
    }
}

async function handleAccept() {
    const result = await Swal.fire({
        title: "Are you sure want to accept it",
        text: "You won't be able to revert this!",
        icon: "warning",
        showCancelButton: true,
        confirmButtonColor: "#3085d6",
        cancelButtonColor: "#d33",
        confirmButtonText: "Yes!",
    });
    return result.isConfirmed;
}

async function ConfirmDuplicate(event) {
    event.preventDefault();
    const confirmed = await handleDuplicate();

    if (confirmed) {
        event.target.submit();
    } else {
        return false;
    }
}

async function handleDuplicate() {
    const result = await Swal.fire({
        title: "Are you sure want to coppy it item",
        text: "if you agree than click on yes!",
        icon: "warning",
        showCancelButton: true,
        confirmButtonColor: "#3085d6",
        cancelButtonColor: "#d33",
        confirmButtonText: "Yes!",
    });
    return result.isConfirmed;
}
