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
		"content": `<style>.gyvzypbre {
  fill: currentColor;
  d: path("M14.959 10.428a4.8 4.8 0 0 0-.971.572H9.017q.05-1.574.286-3.132c.192-1.251.476-2.5.95-3.677c.239-.593.528-1.187.948-1.675c.192-.223.48-.516.799-.516s.607.293.799.516c.501.582.831 1.334 1.09 2.046c.388 1.068.636 2.184.808 3.306q.195 1.274.262 2.56M8.822 2.517c-.436.838-.752 1.747-.999 2.658c-.512 1.889-.746 3.873-.808 5.825H2.05a9.99 9.99 0 0 1 6.772-8.483m8.114 7.476c-.104-1.622-.334-3.248-.759-4.817c-.247-.912-.562-1.819-.999-2.659a10.02 10.02 0 0 1 6.664 7.702a1 1 0 0 1-.186.781H20.01a5.04 5.04 0 0 0-3.074-1.007M20 15.171A3 3 0 0 1 22 18v1a3 3 0 0 1-3 3h-4a3 3 0 0 1-3-3v-1c0-1.27.803-2.405 2-2.829V15a3 3 0 1 1 6 0ZM2.048 13h4.97l.003.162l.063 1.13l.102 1.093l.14 1.051l.176 1.003l.21.952l.243.895l.276.836l.309.771l.289.593A10 10 0 0 1 2.048 13M16 15h2a1 1 0 0 0-2 0m-1 2a1 1 0 0 0-1 1v1a1 1 0 0 0 1 1h4a1 1 0 0 0 1-1v-1a1 1 0 0 0-1-1Z");
}
</style><path class="gyvzypbre"/>`,
		"fallback": "coolicons:globe-lock-corner-fill-round",
	});
}

export default Component;
