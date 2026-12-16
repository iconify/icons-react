import { Icon } from '@iconify/css-react';
import { createElement } from 'react';

const viewBox = {"width":48,"height":48};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<style>.a_nemlbnk {
  fill: none;
  stroke: currentColor;
  stroke-dashoffset: 3;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M15.214 27.284c-2.256-.3-2.885 1.924-3.537 3.762c-.326.92-.692 2.395-.312 3.368c-.565.659-.295 1.18.286 1.075c.147.572.887.855 1.43.467c.202.589 1.215.832 1.667-.01c.532.364 1.692.254 1.736-.576c1.524.24 1.876-.988 1.142-1.836m.76-.888c.228.544 1.179.755 1.502.301c.368.509 1.086.422 1.277.064");
}

.acovqxb6l {
  fill: none;
  stroke: currentColor;
  stroke-dashoffset: 3;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M19.621 11.818c-.629 1.015-.976 2.277-1.324 3.663m12.019 11.663c1.56.978.91 3.32.252 4.098c.065 2.523.025 3.789.323 6.274c-.799.863-1.447.583-3.13.575l-.786-6.063M23.5 27.232c1.9 1.177 1.52 3.216 1.092 4.685l.278 6.728c-1.2.476-1.895.325-3.255-.436l.063-1.585l-.619-4.946");
}

.d0hzblf4f {
  fill: none;
  stroke: currentColor;
  stroke-dashoffset: 3;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M24.81 31.956c2.095.414 3.36-.364 3.832-1.945m-.596 8.138c.04.583-.123 1.035.635 1.191c.964.199 1.717.364 2.025-.139c.928-.135.275-.626-.159-1.012m-8.704.357c.103.523-.154.948.636 1.121l1.081.239c.365.08.454.043.516-.278c.823.205 1.098-.016.616-.546m1.606-.068l.378-.003m10.047-8.045c-.05 4.71-.671 8.335-3.837 8.119m-.671-.601c2.043-1.608 2.338-4.241 2.158-7.202m-7.903-2.075l-.154.968m1.726-1.095l-.842.576l.365.87m-2.526-1.712l.73.716l-.688.533m-8.441-3.037c-.729-.035-1.433.329-2.11.901c-1.116.94-1.361 2.625-1.152 3.275c-.424.412-.398 1.035.1 1.43c.82.65 1.29.565 1.845-.18c.963.053 1.951-.099 2.72-.853c.264-.26.44-.546.548-.826");
}

.fdo-mebwg {
  fill: none;
  stroke: currentColor;
  stroke-dashoffset: 3;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M10.077 36.312c-.468.84-.69 2.208-.63 3.365m6.908.239c.8-.055 1.567-.09 2.25-.2c.67-.107 1.26-.286 1.717-.625m-2.405-2.981c.922.158 2.202.179 3.176-.06");
}

.iotz2-bev {
  fill: none;
  stroke: currentColor;
  stroke-dashoffset: 3;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M33.227 13.596c1.262.904 2.333 2.341 2.123 3.692c-1.139-.201-2.644-.291-3.294-.02c-.452-1.353-1.737-2.632-2.68-3.414c1.158.627 1.6 2.36.913 3.732c-1.758.134-3.136.953-5.399.774c.052-1.413-.172-2.285-.536-3.335c.308.953.196 2.597-1.052 3.772c-.6.323-1.598.354-2.68.178c-.629-1.002-.353-2.368.338-3.572");
}

.kxa2emb9w {
  fill: none;
  stroke: currentColor;
  stroke-dashoffset: 3;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M37.494 29.356c2.486-4.838 1.622-10.02-1.727-14.986c.533-.476.676-.97.556-1.528c-2.722.719-2.759-2.07-8.793-1.41c-3.952.434-5.967.998-9.12 4.308c1.173 1.132.254 2.666-.705 3.176c.78 1.237-.1 2.437-1.25 2.66c.499 1.577-.473 2.471-1.727 2.421c.116 1.77-.84 2.292-2.184 2.025c-.013 1.295-.838 2.063-1.99 1.67c-2.081 1.487-.904-1.053.45-2.597c.115-4.312.506-9.676 4.238-12.772c3.37-2.796 8.172-4.539 14.569-3.116c2.505.557 4.85 1.876 4.49 3.48");
}

.m-3jgeb9f {
  fill: none;
  stroke: currentColor;
  stroke-dashoffset: 3;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M17.943 34.934c-.163 1.158.059 3.468-1.17 4.485c-1.059.875-4.54 1.09-8.972.219c-.242-1.119-.072-2.255.714-3.057c.476-.214 1.07-.376 1.728-.489");
}

.voxyd01al {
  fill: none;
  stroke: currentColor;
  stroke-dashoffset: 3;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M28.435 16.014c-.122.79-.334 1.274-.646 1.909m5.418-.675c.64.812 1.163 1.611 1.33 2.541c2.42-.23 3.659 1.496 2.944 3.37c-1.276 3.348-10.055 5.091-15.98 3.508m-2.764-7.334a34 34 0 0 1-1.31 10.162c.51.232 2.27.531 2.799-3.454m1.627-6.867c.23 2.625.139 6.812-1.21 10.063");
}

.wxkc7kbcl {
  fill: none;
  stroke: currentColor;
  stroke-dashoffset: 3;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M9.5 5.5h29c2.216 0 4 1.784 4 4v29c0 2.216-1.784 4-4 4h-29c-2.216 0-4-1.784-4-4v-29c0-2.216 1.784-4 4-4");
}

.y7kp1u43n {
  fill: none;
  stroke: currentColor;
  stroke-dashoffset: 3;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M35.549 25.347c-.006 1.761-.27 3.06-.893 4.565c1.032-.145 2.142-.573 2.441-2.164");
}
</style><path class="wxkc7kbcl"/><path class="iotz2-bev"/><path class="voxyd01al"/><path class="y7kp1u43n"/><path class="kxa2emb9w"/><path class="acovqxb6l"/><path class="d0hzblf4f"/><path class="a_nemlbnk"/><path class="m-3jgeb9f"/><path class="fdo-mebwg"/>`,
		"fallback": "arcticons:trickcal-chibi-go",
	});
}

export default Component;
