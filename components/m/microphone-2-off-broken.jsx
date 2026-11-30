import { Icon } from '@iconify/css-react';
import { createElement } from 'react';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<style>.anf6_8bno {
  d: path("M7 8H8");
}

.ayo73pbzj {
  d: path("M2 2L22 22");
}

.hntgybcog {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--1-5px, 1.5px);
}

.iol00db5e {
  d: path("M17.1358 17.1348C16.7461 17.4614 16.3247 17.7516 15.877 18");
}

.jtvt129xl {
  d: path("M15.0002 15.0001C14.1645 15.6279 13.1257 15.9999 12 15.9999C9.2386 15.9999 7 13.7613 7 10.9999V7.99994C7 7.68694 7.0288 7.38074 7.0838 7.08374");
}

.obcs1cbgf {
  d: path("M12 19V22");
}

.ok2ly6b8s {
  d: path("M4 10V11C4 15.4183 7.5817 19 12 19");
}

.okn2bfu3q {
  d: path("M14.4551 11H16.9995");
}

.qgyb2uxif {
  d: path("M13.5 8H17");
}

.roggf2q4u {
  d: path("M7 11H9");
}

.ufdhihbso {
  d: path("M19.9995 10V11C19.9995 12.5806 19.5411 14.0541 18.75 15.2949");
}

.yr6s5lanz {
  d: path("M8.20312 4.7471C9.12012 3.6776 10.4811 3 12.0004 3C14.7618 3 17.0004 5.2386 17.0004 8V11C17.0004 11.7456 16.8372 12.453 16.5446 13.0886");
}
</style><g class="hntgybcog"><path class="jtvt129xl"/><path class="yr6s5lanz"/><path class="qgyb2uxif"/><path class="okn2bfu3q"/><path class="anf6_8bno"/><path class="roggf2q4u"/><path class="obcs1cbgf"/><path class="ufdhihbso"/><path class="iol00db5e"/><path class="ok2ly6b8s"/><path class="ayo73pbzj"/></g>`,
		"fallback": "solar:microphone-2-off-broken",
	});
}

export default Component;
