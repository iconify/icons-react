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
		"content": `<style>.c0l_nk1yb {
  fill: var(--svg-color--4de94c, #4de94c);
  d: path("M6.6 15.33a2.3 2.3 0 0 1-1.35-.43a1.05 1.05 0 0 1-.35-1.4a1 1 0 0 1 .35-.36a2.45 2.45 0 0 1 2.86.02a1.05 1.05 0 0 1 .28 1.41a1 1 0 0 1-.27.28a2.3 2.3 0 0 1-1.5.48");
}

.dmw1bz0md {
  fill: var(--svg-color--f89b36, #f89b36);
  d: path("m23.2 13.43l-1.16-1.14a.3.3 0 0 0-.4-.07l-.07.1l-.96 1.26a.2.2 0 0 0 0 .35l.9.9a.26.26 0 0 0 .34 0l1.3-1l.17-.2z");
}

.gck1ymbfo {
  fill: var(--svg-color--dbaf7b, #dbaf7b);
  d: path("M27.5 5.5h-9.3l-2.1 4.2H4.4v16.8h25.2v-21zm0 18.7H6.6V11.8h20.8zm0-14.5h-8.2l1.1-2.1h7.1z");
}

.h4x3f9neo {
  fill: var(--svg-color--8f9fa0, #8f9fa0);
  d: path("M17.17 17.1s4.56-1.3 3.1-3.03c0 0-1-.46-1.7 1.17a5 5 0 0 1-1.4 1.88");
}

.h8s9p81oc {
  fill: var(--svg-color--f60000, #f60000);
}

.hr4-jlb4j {
  fill: var(--svg-color--3783ff, #3783ff);
  d: path("M7 16.8a3 3 0 0 1 1.81.59a1.3 1.3 0 0 1 .37 1.78a1 1 0 0 1-.37.39a3.3 3.3 0 0 1-3.73 0a1.3 1.3 0 0 1-.38-1.79a1 1 0 0 1 .4-.4a3 3 0 0 1 1.9-.6");
}

.ilylv_c_d {
  fill: var(--svg-color--fe0, #fe0);
  d: path("M10.3 11.9a1.8 1.8 0 0 1-1.26-.45a.8.8 0 0 1-.1-1.17l.1-.1a1.94 1.94 0 0 1 2.48 0a.8.8 0 0 1 .1 1.17l-.15.14a1.8 1.8 0 0 1-1.18.41");
}

.j52thfb7e {
  fill: var(--svg-color--2a3e4f, #2a3e4f);
  d: path("M30 6.05a7 7 0 0 1-1.34 2.21a55 55 0 0 1-4.38 4.8a.6.6 0 0 1-.63.21a1 1 0 0 1-.3-.18q-.49-.48-.97-.98a.55.55 0 0 1-.1-.76l.07-.07l.07-.05A56 56 0 0 1 27.2 6.9a11 11 0 0 1 1.66-1.1a4 4 0 0 1 .58-.23a.4.4 0 0 1 .55.2z");
}

.j5mb3xj-p {
  fill: var(--svg-color--32495d, #32495d);
  d: path("M22.86 12.6L30 5.8s.05-.47-.55-.23s-.93-.21-7.12 5.71a.5.5 0 0 0 .04.8z");
}

.lqcxtfbpf {
  fill: var(--svg-color--a86749, #a86749);
  d: path("M25.68 10.02a9 9 0 0 1 1.85 1.66a5.5 5.5 0 0 1 .2 7.1a6 6 0 0 1-3.7 2.06a11 11 0 0 1-3.95-.08a13 13 0 0 0-1.87-.21a1.05 1.05 0 0 0-1.22.85a1.2 1.2 0 0 0 .21.89a13 13 0 0 0 1 1.28a2.3 2.3 0 0 1 .6 1.17a.93.93 0 0 1-.57 1.1a7.5 7.5 0 0 1-3.67.63a17.5 17.5 0 0 1-9.02-2.97a8 8 0 0 1-3.43-5.17a7 7 0 0 1 1.17-5.3a11.7 11.7 0 0 1 5.04-4.2a17.5 17.5 0 0 1 13.62-.7c.04.03 3.65 1.95 3.73 1.88");
}

.pxzzd-6yr {
  d: path("M14.7 10.3a1.4 1.4 0 0 1-1.03-.37a.7.7 0 0 1-.05-1l.04-.06a1.5 1.5 0 0 1 1.99 0a.7.7 0 0 1 .06 1l-.1.1a1.4 1.4 0 0 1-.9.35");
}

.qi2hcb-rf {
  fill: var(--svg-color--7e8c8d, #7e8c8d);
  d: path("M17.2 17.1v.03a2.64 2.64 0 0 0 3.48-.54a1.8 1.8 0 0 0 .46-1.4A1.4 1.4 0 0 0 19.98 14a1.2 1.2 0 0 0-1.08.47a2 2 0 0 0-.3.77a3 3 0 0 1-1.43 1.85z");
}

.qolx4tbej {
  fill: var(--svg-color--dbaf7b, #dbaf7b);
  d: path("M25.7 13.7H.5l3.8 12.8h25.2z");
}

.sihhcsvzg {
  fill: var(--svg-color--4c1ac6, #4c1ac6);
  d: path("M12.34 19.98a3.3 3.3 0 0 1 2.1.66a1.45 1.45 0 0 1 .42 1.96a1 1 0 0 1-.44.44a3.7 3.7 0 0 1-4.2 0a1.45 1.45 0 0 1-.45-1.96a1 1 0 0 1 .46-.46a3.3 3.3 0 0 1 2.1-.64");
}

.ug_b08udq {
  fill: var(--svg-color--ff8c00, #ff8c00);
}

.vbswd6buj {
  fill: var(--svg-color--e9bb42, #e9bb42);
  d: path("m21.02 14.35l1.6-1.49l-.6-.6a.3.3 0 0 0-.4 0l-.04.05c-.24.3-1.35 1.25-.95 1.63z");
}
</style><path class="gck1ymbfo"/><path class="qolx4tbej"/><g transform="translate(8.62 11.11)scale(.7127)"><path class="lqcxtfbpf"/><path class="hr4-jlb4j"/><path class="c0l_nk1yb"/><path class="ilylv_c_d"/><path class="sihhcsvzg"/><path class="j52thfb7e"/><path class="qi2hcb-rf"/><path class="dmw1bz0md"/><g class="ug_b08udq"><path id="SVGa7zjgcFa" class="pxzzd-6yr"/></g><path class="h4x3f9neo"/><path class="vbswd6buj"/><path class="j5mb3xj-p"/><use x="4.5" y=".34" href="#SVGa7zjgcFa" class="h8s9p81oc"/></g>`,
		"fallback": "vscode-icons:folder-type-theme-opened",
	});
}

export default Component;
