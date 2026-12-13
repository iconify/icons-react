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
		"content": `<style>.h8o__ub8n {
  stroke: var(--svg-color--231f20, #231f20);
  stroke-width: var(--svg-stroke-width--0-06px, 0.06px);
}

.mc6zzdtdp {
  fill: var(--svg-color--cccccb, #cccccb);
  d: path("M23.6 22.2H9.5a1.2 1.2 0 0 1-1.2-1.1V3.17a1.2 1.2 0 0 1 1.24-1.11h14a1.2 1.2 0 0 1 1.27 1.11v17.9a1.2 1.2 0 0 1-1.24 1.13m-2.1-5.44a1.17 1.17 0 1 0 1.14 1.16a1.17 1.17 0 0 0-1.16-1.17Z");
}

.p45w0achk {
  fill: var(--svg-color--dcb67a, #dcb67a);
  d: path("M21.35 24.02H7.3a1.2 1.2 0 0 1-1.24-1.15V4.9a1.2 1.2 0 0 1 1.25-1.14h14.04a1.2 1.2 0 0 1 1.25 1.15v18a1.2 1.2 0 0 1-1.25 1.1");
}

.p8xp-hbib {
  fill: var(--svg-color--fff, #fff);
  d: path("M22.2 6.86H10.8V5.32h11.4Zm-.01 1.6H10.8v1.53h11.4Zm0 3.4H10.8v1.54h11.39Zm-5.12 3.42h-6.26v1.54h6.26Z");
}

.viszcf8ll {
  fill: var(--svg-color--4778bc, #4778bc);
  fill-rule: evenodd;
  d: path("M19.24 24.02a1.34 1.34 0 0 0-1.12 1.47v3A1.33 1.33 0 0 0 19.25 30h5.6a1.33 1.33 0 0 0 1.12-1.47l-.06-3.04c0-.8-.44-1.47-1.06-1.47V20.5a3.03 3.03 0 0 0-2.73-3.3a.6.6 0 0 0-.34.07a.7.7 0 0 0-.36.66a.7.7 0 0 0 .4.62l.24.06c.82.02 1.54.97 1.52 2.8v2.6m-1.13 2.68v1.26a.26.26 0 0 1-.52 0v-1.26a.7.7 0 0 1-.5-.7a.77.77 0 0 1 1.53.01a.7.7 0 0 1-.5.69Z");
}
</style><g class="h8o__ub8n"><path class="p45w0achk"/><path class="mc6zzdtdp"/><path class="p8xp-hbib"/></g><path class="viszcf8ll"/>`,
		"fallback": "vscode-icons:file-type-nsri-integrity",
	});
}

export default Component;
