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
		"content": `<style>.vsiq-eb9r {
  fill: currentColor;
  d: path("M11.998 9H8.017q.035-1.097.164-2.187c.141-1.196.502-3.383 1.302-4.434C9.599 2.228 9.789 2 10 2c.159 0 .32.027.464.096c.603.289.914 1.244 1.069 1.841c.216.832.314 1.693.376 2.549q.085 1.255.089 2.514M7.14 2.527c-.351.855-.576 1.766-.741 2.673A26 26 0 0 0 6.016 9H2.061A8.01 8.01 0 0 1 7.14 2.527m6.099.157A8 8 0 0 1 17.938 9h-3.94c-.009-1.212-.045-2.428-.185-3.633c-.105-.906-.264-1.822-.574-2.683M2.061 11h3.955c.034 1.275.162 2.545.383 3.801c.165.907.391 1.818.742 2.672A8.01 8.01 0 0 1 2.061 11m5.956 0h9.922a8 8 0 0 1-.949 2.894a1 1 0 0 1-.558.462l-2.316.772a3 3 0 0 0-1.27.777a2.95 2.95 0 0 0-.737 1.275a1 1 0 0 1-.798.712a8 8 0 0 1-1.251.11L10 18c-.211 0-.401-.228-.517-.379c-.8-1.051-1.162-3.251-1.302-4.434A26 26 0 0 1 8.017 11m7.69 6.293L17 18.586l3.293-3.293a.999.999 0 1 1 1.414 1.414l-4 4a1 1 0 0 1-1.414 0l-2-2a1 1 0 0 1 1.414-1.414");
}
</style><path class="vsiq-eb9r"/>`,
		"fallback": "coolicons:globe-check-corner-fill-sharp",
	});
}

export default Component;
