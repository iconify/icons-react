import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dxrxux03s.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="dxrxux03s"/>`,
		"fallback": "qingicon:recycle-circle-cw",
	});
}

export default Component;
