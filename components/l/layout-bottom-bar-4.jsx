import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/o/oai-87bsw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="oai-87bsw"/>`,
		"fallback": "qingicon:layout-bottom-bar-4",
	});
}

export default Component;
