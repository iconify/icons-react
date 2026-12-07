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
		"content": `<style>.il5b0ab_c {
  fill: var(--svg-color--37a5cc, #37a5cc);
  d: path("M6.53 3.23h19.9a1.5 1.5 0 0 1 1.51 1.51v19.38H6.53z");
}

.pp1-u9bgv {
  fill: var(--svg-color--7dc6dd, #7dc6dd);
  d: path("m2 5.96l4.53-2.73v20.9L2 26.84z");
}

.q-c_-__zp {
  fill: var(--svg-color--36697f, #36697f);
  d: path("M4.47 7.88H30v20.89H5.98a1.5 1.5 0 0 1-1.51-1.51z");
}

.w0-59ub1f {
  fill: var(--svg-color--fff, #fff);
  d: path("M19.66 7.88h3.55v11.6h-2.75v-7.5l-1.94 7.49v.01h-2.74l-2.06-7.8v7.8h-2.48V7.88h3.64l2.34 9.31l2.46-9.28z");
}
</style><path class="q-c_-__zp"/><path class="il5b0ab_c"/><path class="pp1-u9bgv"/><path class="w0-59ub1f"/>`,
		"fallback": "vscode-icons:file-type-maya",
	});
}

export default Component;
