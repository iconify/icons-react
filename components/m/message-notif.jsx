import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/g/guj7yd9gg.css';
import '../../css/t/tx50ajbmf.css';
import '../../css/d/da4pueb-l.css';
import '../../css/d/d0355ac2a.css';
import '../../css/f/fzenas9bs.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="guj7yd9gg"/><path class="tx50ajbmf"/><path class="da4pueb-l"/><path class="d0355ac2a"/><path class="fzenas9bs"/></g>`,
		"fallback": "fmicon:message-notif",
	});
}

export default Component;
