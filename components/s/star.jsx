import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dlzjn1b7p.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="dlzjn1b7p"/>`,
		"fallback": "biskit:star",
	});
}

export default Component;
