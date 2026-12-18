import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/ipq1z-bjh.css';
import '../../css/o/oc9a-bclh.css';
import '../../css/z/z76hktkhc.css';
import '../../css/k/kl8erbccn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ipq1z-bjh"><path class="oc9a-bclh"/><path class="z76hktkhc"/><path class="kl8erbccn"/></g>`,
		"fallback": "biskit:tag-add-2",
	});
}

export default Component;
