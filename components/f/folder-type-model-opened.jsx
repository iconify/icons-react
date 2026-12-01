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
		"content": `<style>.bji_zjbeb {
  fill: var(--svg-color--b2cde5, #b2cde5);
  d: path("M19.48 8.85v6l-5.2-3");
}

.c38vn3bau {
  fill: var(--svg-color--0057a9, #0057a9);
  d: path("M14.29 11.85v6l5.19-3m0 0v6l-5.2-3");
}

.hvzw_kbig {
  fill: var(--svg-color--4c89c3, #4c89c3);
  d: path("M29.85 20.85v6l-5.19-3");
}

.io3669nuk {
  fill: var(--svg-color--4c89c3, #4c89c3);
  d: path("M24.67 23.85v6l5.18-3");
}

.k071rub8l {
  fill: var(--svg-color--0057a9, #0057a9);
  d: path("M19.48 20.85v6l5.18-3");
}

.ms_ooab5v {
  fill: var(--svg-color--b2cde5, #b2cde5);
  d: path("M14.29 17.85v6l-5.19-3");
}

.o141o2bea {
  fill: var(--svg-color--b2cde5, #b2cde5);
  d: path("m29.85 20.85l-5.19 3v-6");
}

.osgurvbyj {
  fill: var(--svg-color--4c89c3, #4c89c3);
  d: path("M24.66 11.85v6l-5.19-3");
}

.p10mj4b7r {
  fill: var(--svg-color--b2cde5, #b2cde5);
  d: path("m24.66 11.85l-5.19 3v-6");
}

.pxlpbpbug {
  fill: var(--svg-color--4c89c3, #4c89c3);
  d: path("M14.29 23.85v6l5.19-3");
}

.q1imd7ygz {
  fill: var(--svg-color--7baddb, #7baddb);
  d: path("M25.7 13.7H.5l3.8 12.8h25.2z");
}

.q9efswbws {
  fill: var(--svg-color--7baddb, #7baddb);
  d: path("M27.5 5.5h-9.3l-2.1 4.2H4.4v16.8h25.2v-21Zm0 18.7H6.6V11.8h20.8Zm0-14.5h-8.2l1.1-2.1h7.1Z");
}

.r9dvq8byh {
  fill: var(--svg-color--4c89c3, #4c89c3);
  d: path("M19.48 14.85v6l5.18-3");
}

.rsuetfqvc {
  fill: var(--svg-color--4c89c3, #4c89c3);
  d: path("M19.48 20.85v6l-5.2-3");
}

.usfk5vblp {
  fill: var(--svg-color--b2cde5, #b2cde5);
  d: path("M24.66 17.85v6l-5.19-3");
}

.w4bi8dc4d {
  fill: var(--svg-color--0057a9, #0057a9);
  d: path("M9.1 20.85v6l5.19-3m0 0v6l-5.19-3");
}

.w6-ag1y6v {
  fill: var(--svg-color--b2cde5, #b2cde5);
  d: path("M14.29 17.85v6l5.19-3");
}

.xb7dq7i3n {
  fill: var(--svg-color--0057a9, #0057a9);
  d: path("M24.66 23.85v6l-5.19-3");
}
</style><path class="q9efswbws"/><path class="q1imd7ygz"/><path class="bji_zjbeb"/><path class="p10mj4b7r"/><path class="osgurvbyj"/><path class="c38vn3bau"/><path class="r9dvq8byh"/><path class="usfk5vblp"/><path class="w6-ag1y6v"/><path class="rsuetfqvc"/><path class="k071rub8l"/><path class="ms_ooab5v"/><path class="w4bi8dc4d"/><path class="pxlpbpbug"/><path class="o141o2bea"/><path class="hvzw_kbig"/><path class="xb7dq7i3n"/><path class="io3669nuk"/>`,
		"fallback": "vscode-icons:folder-type-model-opened",
	});
}

export default Component;
