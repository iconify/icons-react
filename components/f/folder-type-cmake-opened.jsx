import { Icon } from '@iconify/css-react';
import { createElement } from 'react';

const viewBox = {"width":32,"height":32};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<style>.badiqhb3e {
  stop-color: var(--svg-color--01a300, #01a300);
}

.d9ofppbqf {
  stop-color: var(--svg-color--d2d2d2, #d2d2d2);
}

.ehydq8i2j {
  d: path("m21.45 21.2l-11.39 9.73L20.5 10.1Z");
}

.f1nbas2bw {
  stop-color: var(--svg-color--b40e0e, #b40e0e);
}

.fd1cb390p {
  stop-color: var(--svg-color--6969e1, #6969e1);
}

.gp6ae-eon {
  d: path("m29.84 29.76l-.06-.03l-8.99-3.65v-.02l-1.48-17.2h.05Zm-9-3.72l8.9 3.62L19.36 9Z");
}

.ha26agz3t {
  d: path("M29.72 29.85H8.92a.2.2 0 0 1-.15-.07a.2.2 0 0 1 .02-.18L19.22 8.78a.2.2 0 0 1 .12-.08a.1.1 0 0 1 .11.08L29.87 29.6a.2.2 0 0 1 .02.19a.2.2 0 0 1-.17.07m-20.8-.15h20.84l-.02-.04l-10.4-20.78L8.93 29.67Z");
}

.hvlsdzlik {
  d: path("m20.98 26.13l-.07-.04l-5.32-2.16l.06-.05l4.68-3.99v.1Zm-5.2-2.23l5.1 2.07l-.63-5.88Z");
}

.j3vck5tmy {
  d: path("m16.85 25.14l4.6-3.92l.64 6.05Z");
}

.nz401ub3w {
  stop-color: var(--svg-color--848484, #848484);
}

.of_frvb8m {
  fill: var(--svg-color--dcb67a, #dcb67a);
  d: path("M25.7 13.7H.5l3.8 12.8h25.2z");
}

.oo2kl4rdk {
  stop-color: var(--svg-color--1011a1, #1011a1);
}

.oq8n5-bdi {
  stop-color: var(--svg-color--ff5959, #ff5959);
}

.p0p6hxb8j {
  d: path("m16.83 25.12l14.13 5.81h-20.9Z");
}

.rs9i_94ze {
  d: path("M29.8 29.73H8.83l.05-.04l6.77-5.82l.01.01l14.13 5.8Zm-20.83-.05h20.7l-14-5.75Z");
}

.tk-5n3jhk {
  stop-color: var(--svg-color--01df00, #01df00);
}

.tpo-93bpo {
  fill: var(--svg-color--dcb67a, #dcb67a);
  d: path("M27.5 5.5h-9.3l-2.1 4.2H4.4v16.8h25.2v-21Zm0 18.7H6.6V11.8h20.8Zm0-14.5h-8.2l1.1-2.1h7.1Z");
}

.u_q0j5biv {
  d: path("m21.98 27.28l-1.48-17.2l10.45 20.85Z");
}

.x-5v3mh3b {
  d: path("m8.91 29.73l-.03-.03L19.36 8.78v.08L20.32 20h-.01Zm10.4-20.77L8.98 29.6l11.28-9.65Z");
}
</style><defs><linearGradient id="SVGjVt9qego" x1="15.91" x2="21.02" y1="25.74" y2="14.94" gradientUnits="userSpaceOnUse"><stop offset="0" class="oo2kl4rdk"/><stop offset="1" class="fd1cb390p"/></linearGradient><linearGradient id="SVGm608ndAl" x1="20.68" x2="27.8" y1="17.73" y2="29.77" gradientUnits="userSpaceOnUse"><stop offset="0" class="f1nbas2bw"/><stop offset="1" class="oq8n5-bdi"/></linearGradient><linearGradient id="SVGRk1ODdyW" x1="24.8" x2="14.72" y1="28.98" y2="28.14" gradientUnits="userSpaceOnUse"><stop offset="0" class="badiqhb3e"/><stop offset="1" class="tk-5n3jhk"/></linearGradient><linearGradient id="SVGODKzdg9P" x1="19.47" x2="19.34" y1="26.29" y2="21.91" gradientUnits="userSpaceOnUse"><stop offset="0" class="nz401ub3w"/><stop offset="1" class="d9ofppbqf"/></linearGradient></defs><path class="tpo-93bpo"/><path class="of_frvb8m"/><path fill="url(#SVGjVt9qego)" transform="translate(-1.16 -1.23)" class="ehydq8i2j"/><path class="x-5v3mh3b"/><path fill="url(#SVGm608ndAl)" transform="translate(-1.16 -1.23)" class="u_q0j5biv"/><path class="gp6ae-eon"/><path fill="url(#SVGRk1ODdyW)" transform="translate(-1.16 -1.23)" class="p0p6hxb8j"/><path class="rs9i_94ze"/><path fill="url(#SVGODKzdg9P)" transform="translate(-1.16 -1.23)" class="j3vck5tmy"/><path class="hvlsdzlik"/><path class="ha26agz3t"/>`,
		"fallback": "vscode-icons:folder-type-cmake-opened",
	});
}

export default Component;
