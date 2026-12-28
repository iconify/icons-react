import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/b/blavdtbzt.css';
import '../../css/i/i0tkhmkwi.css';
import '../../css/t/tuzxrac2s.css';

const viewBox = {"width":512,"height":512};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="blavdtbzt"/><path class="i0tkhmkwi"/><path class="tuzxrac2s"/>`,
		"fallback": "flag:nr-1x1",
	});
}

export default Component;
