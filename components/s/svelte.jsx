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
		"content": `<style>.hwy1ac2kt {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M38.161 9.661c-3.618-5.185-10.77-6.716-15.95-3.424l-9.084 5.792c-4.799 3.012-6.163 9.206-3.627 14.02c-2.426 3.695-2.284 8.626.344 12.29c3.627 5.185 10.77 6.716 15.95 3.424l9.084-5.792a10.4 10.4 0 0 0 4.709-6.98a10.96 10.96 0 0 0-1.083-7.042c.774-1.18 1.312-2.5 1.558-3.891A11.17 11.17 0 0 0 38.16 9.66");
}

.mmbjd6bmc {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M21.321 38.83a7.23 7.23 0 0 1-7.746-2.87c-1.393-1.948-1.465-4.226-.757-6.417c1.195.962 2.628 1.681 4.357 2.227c-.405 1.904 1.815 3.26 3.222 2.297l9.084-5.792c.942-.59 1.166-1.88.51-2.79a2.17 2.17 0 0 0-2.332-.863c-1.42.64-2.7 1.616-4.014 2.456a6.7 6.7 0 0 1-1.85.81a7.23 7.23 0 0 1-7.745-2.87c-2.113-2.947-1.523-7.229 1.69-9.25l9.084-5.793c4.755-2.999 12.78.996 10.35 8.477c-1.283-1.057-2.797-1.698-4.357-2.227c.392-1.843-1.758-3.299-3.222-2.297L18.51 19.72c-.942.59-1.166 1.88-.51 2.79c.764 1.102 2.171 1.105 2.886.616c4.133-3.05 9.117-5.126 13.05-.15c2.113 2.948 1.523 7.23-1.69 9.252l-9.084 5.792a6.8 6.8 0 0 1-1.849.81");
}
</style><path class="hwy1ac2kt"/><path class="mmbjd6bmc"/>`,
		"fallback": "arcticons:svelte",
	});
}

export default Component;
