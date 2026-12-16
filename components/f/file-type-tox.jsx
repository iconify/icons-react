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
		"content": `<style>.a1yq8gmyl {
  fill: var(--svg-color--364673, #364673);
  d: path("m24.6 13.48l5.36 1.74A12.5 12.5 0 0 0 27.4 7.9l-3.2 4.39c-.63.85-.63.86.4 1.19");
}

.a6y7lqbmo {
  fill: var(--svg-color--bcd05f, #bcd05f);
  d: path("m9.5 25.5l.03-.09c-.62-2.26-1.03-4.56-1.56-6.83l-.56-2.65h-.15c-.38 1.4-1.02 2.68-1.52 4.02c-.36.96-.78 1.9-1.17 2.85c-.1.24-.15.5-.44.6a9 9 0 0 0 1.82 2.3c1.2.06 2.4-.13 3.58-.16");
}

.bx4szjnrl {
  fill: var(--svg-color--c2ca37, #c2ca37);
  d: path("m6.96 14.97l.42.82l3-6.49l.3-.56l-.02-.13L5.5 6.86a6 6 0 0 0-1.24 1.6z");
}

.do_dddbwn {
  fill: var(--svg-color--6e897c, #6e897c);
  d: path("M22.7 19.8a11 11 0 0 1-2.04 1.67q-2.57 2.03-5.16 4.04a2 2 0 0 1-.38.18l-.02.14v.14c2.16.23 4.24.8 6.35 1.2c.1 0 .15.15.23.24a.6.6 0 0 0 .28-.47c.15-1.3.27-2.56.45-3.83a26 26 0 0 1 .44-3.18v-.13Z");
}

.eu2obfb0z {
  fill: var(--svg-color--869048, #869048);
  d: path("M18.95 8.88a12 12 0 0 0-2.04-.08a50 50 0 0 0-5.2-.2a1.4 1.4 0 0 1-.9-.15l-.14.15v.14a32 32 0 0 1 2.25 3.1c.6.8 1.18 1.67 1.76 2.5c1.06-1.1 1.88-2.38 2.84-3.56l1.45-1.75z");
}

.ga8kvhbxd {
  fill: var(--svg-color--2e4880, #2e4880);
  d: path("M22.84 19.93q1.64 1.42 3.16 2.98a6 6 0 0 0 1.4 1.21a12 12 0 0 0 2.55-7.06c-2.4.81-4.74 1.83-7.11 2.74v.1");
}

.gbiq74r2d {
  fill: var(--svg-color--587789, #587789);
  d: path("M26 22.92a52 52 0 0 0-3.16-2.99a26 26 0 0 0-.44 3.17q-.24 1.92-.44 3.84a.6.6 0 0 1-.3.47l-3.26 2.41a14 14 0 0 0 5.06-1.95a12 12 0 0 0 3.94-3.75a6 6 0 0 1-1.4-1.2");
}

.hi07w5bwa {
  fill: var(--svg-color--8ba97b, #8ba97b);
  d: path("M15.1 25.98q.01-.07 0-.14a61 61 0 0 1-5.56-.3h-.01q1.63 1.51 3.3 3.02a8 8 0 0 1 1.29 1.32V30h1.7l-.7-4Z");
}

.k2dbibaxo {
  fill: var(--svg-color--555f61, #555f61);
  d: path("m30 15.34l-.04-.12l-5.36-1.74c-1.03-.34-1.02-.34-.4-1.2l3.2-4.39a4 4 0 0 0-.97-1.18q-3.69 1.2-7.44 2.18h-.04l.02.14q2.39 1.96 4.55 4.15l-.46 4.37l-.25 2.25h.03c2.37-.91 4.7-1.93 7.11-2.74l.05-.26z");
}

.kb2olg0uq {
  fill: var(--svg-color--d4e64e, #d4e64e);
  d: path("M4.57 22.79q.6-1.42 1.17-2.85c.5-1.34 1.14-2.62 1.52-4.01H2a13.5 13.5 0 0 0 2.13 7.47c.29-.1.34-.36.44-.61");
}

.lripi22_u {
  fill: var(--svg-color--647665, #647665);
  d: path("M16.61 14.16c-.56.08-1.2-.05-1.64.47l7.08 4.71l.64.46h.12q.14-1.12.25-2.25l.46-4.37z");
}

.m7x84rktb {
  fill: var(--svg-color--769788, #769788);
  d: path("M21.68 27.4c-.08-.07-.14-.2-.23-.23c-2.1-.4-4.2-.96-6.33-1.2l.71 4.03h2.14c.08-.21.3-.1.43-.18z");
}

.m9-lq6fyn {
  fill: var(--svg-color--9fb96e, #9fb96e);
  d: path("m12.82 28.56l-3.3-3.02c-1.2.03-2.38.22-3.57.16a13.5 13.5 0 0 0 8.16 4.17a8 8 0 0 0-1.28-1.32");
}

.mi9n9rb6d {
  fill: var(--svg-color--727f5f, #727f5f);
  d: path("M17.52 10.79c-.96 1.17-1.8 2.46-2.84 3.56l-.02.15l.3.14c.45-.53 1.1-.4 1.65-.48q3.45-.5 6.9-.97a62 62 0 0 0-4.54-4.15z");
}

.o4b51kbnx {
  fill: var(--svg-color--7b916e, #7b916e);
  d: path("M14.68 14.62c-.03 1.13.2 2.24.16 3.36c-.09 2.34.23 4.68.13 7.02a1.4 1.4 0 0 0 .15.7a2 2 0 0 0 .37-.2a327 327 0 0 0 5.17-4.03a11 11 0 0 0 2.03-1.67l-.64-.46l-7.08-4.7l-.3-.15z");
}

.pbbtluyzc {
  fill: var(--svg-color--d5e238, #d5e238);
  d: path("M7.26 15.93h.1l.02-.14q-.22-.4-.42-.82L4.27 8.46A13.4 13.4 0 0 0 2 15.93Z");
}

.qegr1ubsg {
  fill: var(--svg-color--656945, #656945);
  d: path("M15.94 2.13a.95.95 0 0 1 1.15.77a16 16 0 0 0 .75 1.7q.84.06 1.7.2l5.73.78a12 12 0 0 0-5.9-3.14a11 11 0 0 0-4.09-.36l-.2.03a6 6 0 0 0 .85.02");
}

.qk3s8-b-l {
  fill: var(--svg-color--5a614f, #5a614f);
  d: path("m17.83 4.6l1.16 4.3c2.5-.67 5-1.37 7.44-2.19a4 4 0 0 0-1.16-1.13l-5.75-.8l-1.69-.2");
}

.w2i4a451b {
  fill: var(--svg-color--7e813d, #7e813d);
  d: path("M10.82 8.46a1.4 1.4 0 0 0 .9.14a50 50 0 0 1 5.2.2a12 12 0 0 1 2.03.08h.04l-1.16-4.3a16 16 0 0 1-.75-1.68a.95.95 0 0 0-1.14-.77a6 6 0 0 1-.85-.01q.1 0 .2-.03l-.2.03a.1.1 0 0 0-.12.02l-3.78 5.7l-.37.6");
}

.xdui2vcgo {
  fill: var(--svg-color--a5b14b, #a5b14b);
  d: path("m14.66 14.5l.02-.15q-.86-1.27-1.76-2.5a32 32 0 0 0-2.24-3.1q-.15.31-.3.55l-3 6.49v.14h.03Z");
}

.ydfo8_w2v {
  fill: var(--svg-color--abb130, #abb130);
  d: path("m10.67 8.6l.15-.14l.37-.61l3.78-5.71a7 7 0 0 0-2.3.3A13 13 0 0 0 5.5 6.85z");
}

.yio2fbctc {
  fill: var(--svg-color--899f66, #899f66);
  d: path("M15.12 25.7a1.4 1.4 0 0 1-.15-.7c.1-2.34-.2-4.68-.13-7c.03-1.14-.2-2.25-.16-3.37a41 41 0 0 0-1.91 3.91c-1.12 2.28-2.16 4.58-3.24 6.87l.01.14c1.85.16 3.7.3 5.56.28v-.1");
}

.zrv4gf80e {
  fill: var(--svg-color--a4b558, #a4b558);
  d: path("M12.76 18.54a41 41 0 0 1 1.92-3.91q0-.08.02-.15h-.03L7.4 15.93c.2.9.36 1.78.56 2.66c.53 2.28.94 4.58 1.56 6.83q1.58-3.46 3.23-6.87");
}
</style><path class="m7x84rktb"/><path class="hi07w5bwa"/><path class="k2dbibaxo"/><path class="w2i4a451b"/><path class="ydfo8_w2v"/><path class="bx4szjnrl"/><path class="gbiq74r2d"/><path class="a6y7lqbmo"/><path class="ga8kvhbxd"/><path class="a1yq8gmyl"/><path class="kb2olg0uq"/><path class="pbbtluyzc"/><path class="qk3s8-b-l"/><path class="qegr1ubsg"/><path class="m9-lq6fyn"/><path class="do_dddbwn"/><path class="yio2fbctc"/><path class="lripi22_u"/><path class="eu2obfb0z"/><path class="mi9n9rb6d"/><path class="xdui2vcgo"/><path class="zrv4gf80e"/><path class="o4b51kbnx"/>`,
		"fallback": "vscode-icons:file-type-tox",
	});
}

export default Component;
