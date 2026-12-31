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
		"content": `<style>.ik_nlfbih {
  fill: currentColor;
  d: path("M7 5h4a5.01 5.01 0 0 1 4.77 3.497l.783-.391c1.12-.56 2.457-.597 3.583-.034c.534.267.996.658 1.328 1.154c.352.527.536 1.141.536 1.774v2c0 .633-.184 1.247-.536 1.774a3.44 3.44 0 0 1-1.328 1.154c-1.126.563-2.463.526-3.583-.034l-.783-.391A5.01 5.01 0 0 1 11 19H7a5 5 0 0 1-5-5v-4a5 5 0 0 1 5-5m5 6h-2V9a1 1 0 0 0-2 0v2H6a1 1 0 0 0 0 2h2v2a1 1 0 0 0 2 0v-2h2a1 1 0 0 0 0-2m4-.382v2.764l1.447.724c.295.15.621.228.951.228C19.171 14.332 20 13.852 20 13v-2c0-.852-.829-1.332-1.602-1.334c-.33 0-.656.078-.951.228Z");
}
</style><path class="ik_nlfbih"/>`,
		"fallback": "coolicons:video-plus-fill-round",
	});
}

export default Component;
