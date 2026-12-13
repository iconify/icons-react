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
		"content": `<style>.a3o4o3tyh {
  fill: var(--svg-color--ff394ba6, #ff394ba6);
  d: path("M15.78 3.44L6.92 5.77L2 21.62l8.85-2.33z");
}

.bu9fq_buy {
  fill: var(--svg-color--00ff5da6, #00ff5da6);
  d: path("m30 10.38l-4.93 15.85l-8.85 2.33l4.93-15.85z");
}

.l0vr0y85d {
  fill: var(--svg-color--ffaf00a6, #ffaf00a6);
  d: path("m6.92 5.77l14.23 6.94l-4.93 15.85L2 21.62z");
}

.m_cy7ub4w {
  fill: var(--svg-color--00f0f9a6, #00f0f9a6);
  d: path("m15.78 3.44l-4.93 15.85l14.23 6.94L30 10.38z");
}

.nhcj0ofhc {
  fill: var(--svg-color--6092ffa6, #6092ffa6);
  d: path("M15.78 3.44L30 10.38l-8.85 2.33L6.92 5.77z");
}

.qggxw_boo {
  fill: var(--svg-color--ff58eaa6, #ff58eaa6);
  d: path("M10.85 19.29L2 21.62l14.22 6.94l8.86-2.33z");
}
</style><path class="l0vr0y85d"/><path class="bu9fq_buy"/><path class="nhcj0ofhc"/><path class="qggxw_boo"/><path class="a3o4o3tyh"/><path class="m_cy7ub4w"/>`,
		"fallback": "vscode-icons:file-type-styled",
	});
}

export default Component;
