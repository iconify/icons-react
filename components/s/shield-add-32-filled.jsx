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
		"content": `<style>.bwjyrgbxw {
  fill: currentColor;
  d: path("M23 15.5a7.5 7.5 0 1 1 0 15a7.5 7.5 0 0 1 0-15M15.485 2.15c.32-.2.72-.2 1.04 0C22.518 5.81 27.02 6.247 27.08 6.258c.52.04.92.48.92 1v8.257a8.96 8.96 0 0 0-5-1.514a9 9 0 0 0-6.003 15.704c-.377.146-.621.225-.683.245c-.1.03-.2.05-.3.05h-.019c-.1 0-.2-.02-.3-.05C15.215 29.8 4 26.112 4 16.006V7.259c0-.52.4-.95.92-1c.066-.002 4.559-.437 10.565-4.109M23.25 17.5a.75.75 0 0 0-.75.75V22h-3.75a.75.75 0 0 0 0 1.5h3.75v3.75a.75.75 0 0 0 1.5 0V23.5h3.75a.75.75 0 0 0 0-1.5H24v-3.75a.75.75 0 0 0-.75-.75");
}
</style><path class="bwjyrgbxw"/>`,
		"fallback": "fluent:shield-add-32-filled",
	});
}

export default Component;
