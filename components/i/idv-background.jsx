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
		"content": `<style>.ft5dv1b6b {
  fill: none;
}

.mrgto-_qn {
  fill: var(--svg-color--000, #000);
  d: path("M9.82 8.545h-.728v2.073a2.91 2.91 0 1 0 .073 3.76l-.39-.702a2.182 2.182 0 1 1 .288-1.495h.756zm7.272 6.91a2.909 2.909 0 1 0-2.237-4.771l.411.666a2.182 2.182 0 1 1-.356 1.123l-.582-.836a2.9 2.9 0 0 0-.145.909v2.909h.727v-.982a2.9 2.9 0 0 0 2.182.982");
}

.ovgg3abnw {
  fill: var(--svg-color--000, #000);
  d: path("M4.023 12.18a2.909 2.909 0 0 0 5.142 2.2l-.39-.705a2.182 2.182 0 0 1-4.018-1.494z");
}

.qvfchd73u {
  fill: var(--svg-color--1ebcff, #1ebcff);
  d: path("M24 0H0v24h24z");
}

.t_ev7s-sv {
  d: path("M0 0h24v24H0z");
}

.yg8h30b0f {
  fill: var(--svg-color--000, #000);
  fill-rule: evenodd;
  d: path("M12.002 15.455a2.91 2.91 0 1 0 0-5.819a2.91 2.91 0 0 0 0 5.82m0-.727a2.182 2.182 0 1 0 0-4.365a2.182 2.182 0 0 0 0 4.365");
}
</style><g class="ft5dv1b6b"><g clip-path="url(#SVGGJ5CPOeH)"><path class="qvfchd73u"/><path class="mrgto-_qn"/><path class="ovgg3abnw"/><path class="yg8h30b0f"/></g><defs><clipPath id="SVGGJ5CPOeH"><path class="t_ev7s-sv"/></clipPath></defs></g>`,
		"fallback": "token-branded:idv-background",
	});
}

export default Component;
