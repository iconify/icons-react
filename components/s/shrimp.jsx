import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/p/pa3gkmb4u.css';
import '../../css/y/yjrzc9bfg.css';
import '../../css/m/mb253i2nx.css';
import '../../css/z/zap3x27dr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="pa3gkmb4u wm-k"/><path class="wm-k yjrzc9bfg"/><path class="mb253i2nx wm-k"/><path class="wm-k zap3x27dr"/>`,
		"fallback": "withicons-bauhaus:shrimp",
	});
}

export default Component;
