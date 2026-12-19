import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/ilwc_pa7r.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ilwc_pa7r"/>`,
		"fallback": "qingicon:cpu-lightning",
	});
}

export default Component;
