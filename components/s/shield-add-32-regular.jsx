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
		"content": `<style>.b12-opbwr {
  fill: currentColor;
  d: path("M23 15.5a7.5 7.5 0 1 1 0 15a7.5 7.5 0 0 1 0-15M15.485 2.15c.32-.2.72-.2 1.04 0C22.518 5.81 27.02 6.247 27.08 6.258c.52.04.92.48.92 1v8.257a9 9 0 0 0-2.009-1.004V8.128c-1.65-.29-5.358-1.21-9.996-3.949C11.357 6.92 7.648 7.828 6 8.128v7.878c0 7.002 6.71 10.543 9.298 11.65a9 9 0 0 0 1.7 2.049c-.377.146-.621.225-.683.245c-.1.03-.2.05-.3.05h-.019c-.1 0-.2-.02-.3-.05C15.215 29.8 4 26.112 4 16.006V7.259c0-.52.4-.95.92-1c.066-.002 4.559-.437 10.565-4.109M23.25 17.5a.75.75 0 0 0-.75.75V22h-3.75a.75.75 0 0 0 0 1.5h3.75v3.75a.75.75 0 0 0 1.5 0V23.5h3.75a.75.75 0 0 0 0-1.5H24v-3.75a.75.75 0 0 0-.75-.75");
}
</style><path class="b12-opbwr"/>`,
		"fallback": "fluent:shield-add-32-regular",
	});
}

export default Component;
