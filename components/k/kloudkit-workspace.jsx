import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hxv5-xbia.css';
import '../../css/x/xkv9kccma.css';
import '../../css/q/q8n2elepq.css';

const viewBox = {"width":512,"height":512};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="hxv5-xbia"/><path class="xkv9kccma"/><path class="q8n2elepq"/>`,
		"fallback": "selfhst:kloudkit-workspace",
	});
}

export default Component;
