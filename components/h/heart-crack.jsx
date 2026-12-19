import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xr7ocv-go.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="xr7ocv-go"/>`,
		"fallback": "qingicon:heart-crack",
	});
}

export default Component;
