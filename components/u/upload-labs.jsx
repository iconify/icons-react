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
		"content": `<style>.ls8d0g3fd {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M40.64 17.518L27.765 9.414a6.44 6.44 0 0 0-6.865 0L8.028 17.518a1.733 1.733 0 0 0 0 2.934L20.9 28.556a6.44 6.44 0 0 0 6.865 0l12.873-8.104a1.733 1.733 0 0 0 0-2.934");
}

.nqz5f2-xz {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M24.333 26.609c-.66 0-1.307-.187-1.868-.54l-11.253-7.084l11.254-7.084a3.5 3.5 0 0 1 3.736 0l11.253 7.084L26.2 26.07c-.56.353-1.206.54-1.868.54m-10.068 3.371l-1.73 1.194v3.172l-2.347 1.4m9.845-1.937l-1.73 1.195v3.171l-2.347 1.4M9.077 26.397l-1.729 1.195v3.171L5 32.163m28.736-2.182l1.73 1.194v3.172l2.347 1.4m-9.845-1.937l1.73 1.195v3.171l2.347 1.4m6.878-13.179l1.73 1.195v3.171l2.347 1.4");
}

.rlduzibjb {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M7.218 18.985v7.597c0 .563.27 1.127.81 1.467L20.9 36.153a6.44 6.44 0 0 0 6.865 0l12.873-8.104c.54-.34.81-.904.81-1.467V18.67");
}
</style><path class="ls8d0g3fd"/><path class="nqz5f2-xz"/><path class="rlduzibjb"/>`,
		"fallback": "arcticons:upload-labs",
	});
}

export default Component;
