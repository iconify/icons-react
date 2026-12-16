import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/b/bf2rdacsp.css';
import '../../css/z/zz-w2pxls.css';
import '../../css/d/df966acmv.css';
import '../../css/v/v8ujd-b0z.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="bf2rdacsp wm-k"/><path class="wm-a zz-w2pxls"/><path class="df966acmv wm-a"/><path class="v8ujd-b0z wm-a"/>`,
		"fallback": "withicons-bauhaus:citrus",
	});
}

export default Component;
