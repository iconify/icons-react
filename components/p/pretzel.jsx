import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xnq1o_bpc.css';
import '../../css/d/ddgtwsbhb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="wm-k xnq1o_bpc"/><path class="ddgtwsbhb wm-k"/>`,
		"fallback": "withicons-bauhaus:pretzel",
	});
}

export default Component;
