import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/z/zih2av5pb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="zih2av5pb"/>`,
		"fallback": "qingicon:coin-diagonal",
	});
}

export default Component;
