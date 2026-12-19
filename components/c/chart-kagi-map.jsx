import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/q/q86hejdmn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="q86hejdmn"/>`,
		"fallback": "qingicon:chart-kagi-map",
	});
}

export default Component;
