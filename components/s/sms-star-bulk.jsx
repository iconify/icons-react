import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/w/w64jq39kq.css';
import '../../css/g/gjbj12hrt.css';
import '../../css/l/lyw5ijy4a.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="w64jq39kq"/><path class="gjbj12hrt"/><path class="lyw5ijy4a"/></g>`,
		"fallback": "fmicon:sms-star-bulk",
	});
}

export default Component;
