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
		"content": `<style>.k63boptpb {
  fill: currentColor;
  d: path("M14.959 10.428a5 5 0 0 0-.968.572H9.017q.05-1.574.286-3.132c.192-1.251.476-2.5.95-3.677c.239-.593.528-1.187.948-1.675c.192-.223.48-.516.799-.516s.607.293.799.516c.501.582.831 1.334 1.09 2.046c.388 1.068.636 2.184.808 3.306q.195 1.274.262 2.56M8.822 2.517c-.436.839-.752 1.748-.999 2.659c-.512 1.888-.746 3.872-.808 5.824H2.049a10 10 0 0 1 6.773-8.483m8.115 7.477c-.105-1.622-.335-3.248-.76-4.818c-.247-.912-.562-1.819-.998-2.658a10.02 10.02 0 0 1 6.663 7.701a1 1 0 0 1-.186.781H20.01a5.03 5.03 0 0 0-3.073-1.006M20 15h1a1 1 0 0 1 1 1v5a1 1 0 0 1-1 1h-8a1 1 0 0 1-1-1v-5a1 1 0 0 1 1-1h1a3 3 0 1 1 6 0M2.048 13h4.97l.003.162l.063 1.13l.102 1.093l.14 1.051l.176 1.003l.21.952l.243.895l.276.836l.309.771l.281.577a1 1 0 0 1-.154-.041A10 10 0 0 1 2.048 13M18 15a1 1 0 0 0-2 0Zm-4 2v3h6v-3Z");
}
</style><path class="k63boptpb"/>`,
		"fallback": "coolicons:globe-lock-corner-fill-sharp",
	});
}

export default Component;
