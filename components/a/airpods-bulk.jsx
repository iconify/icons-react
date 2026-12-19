import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/g/gqc1yjbws.css';
import '../../css/x/xf5hjpb_s.css';
import '../../css/a/acj5hnbzh.css';
import '../../css/a/ac710qipk.css';
import '../../css/f/fpnspoq8v.css';
import '../../css/v/vecl42n1z.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="gqc1yjbws"/><path class="xf5hjpb_s"/><path class="acj5hnbzh"/><path class="ac710qipk"/><path class="fpnspoq8v"/><path class="vecl42n1z"/></g>`,
		"fallback": "fmicon:airpods-bulk",
	});
}

export default Component;
