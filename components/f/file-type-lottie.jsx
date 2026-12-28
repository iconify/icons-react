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
		"content": `<style>.nya0hibiy {
  fill: var(--svg-color--007986, #007986);
  fill-rule: evenodd;
  d: path("M9.5 18.43c-2.6.65-4.4 1.9-4.92 4.34a3 3 0 0 0 .43 1.95c.4.72.98 1.19 1.6 1.3l-.5 2.5a5 5 0 0 1-3.32-2.54a5.6 5.6 0 0 1-.7-3.74c.8-3.79 3.73-5.51 6.8-6.28c2.8-.7 6.01-.67 8.44-.65h.54l-.01 2.54h-.5c-2.48-.02-5.38-.04-7.86.58m9.64-3.1l4.46.02l-.02 2.54l-4.45-.02zm5.83.07H30v2.55h-5.04z");
}

.t_42xf-df {
  fill: var(--svg-color--00d1c1, #00d1c1);
  d: path("M5.72 5.91a1.27 1.27 0 1 0 0-2.54a1.27 1.27 0 0 0 0 2.54");
}

.z63juenbu {
  fill: var(--svg-color--00d1c1, #00d1c1);
  fill-rule: evenodd;
  d: path("M8.01 6.08a1.27 1.27 0 0 1 1.8-.21A17 17 0 0 1 11.04 7l.54.54l.03.03l.01.01l-.9.85l.9-.84a1.27 1.27 0 0 1-1.85 1.74l-.01-.01l-.03-.03l-.1-.1l-.37-.38a14 14 0 0 0-1.05-.95a1.27 1.27 0 0 1-.2-1.78m4.11 4.16a1.27 1.27 0 0 1 1.72.55a13 13 0 0 1 1.42 6.3c0 5.04-1.44 8.1-3.45 9.82a7 7 0 0 1-5.7 1.62a1.27 1.27 0 0 1 .48-2.5c.78.15 2.27.05 3.56-1.05c1.27-1.08 2.56-3.32 2.56-7.88c0-2.1-.36-3.66-1.13-5.14a1.27 1.27 0 0 1 .54-1.72");
}
</style><path clip-rule="evenodd" class="z63juenbu"/><path clip-rule="evenodd" class="nya0hibiy"/><path class="t_42xf-df"/>`,
		"fallback": "vscode-icons:file-type-lottie",
	});
}

export default Component;
