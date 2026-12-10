import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/v/v72wjjzip.css';
import '../../css/j/j8_xnntzf.css';
import '../../css/l/lldvcynzt.css';
import '../../css/i/i6gyrgb-l.css';
import '../../css/o/ohxlw9b4m.css';

const viewBox = {"width":512,"height":512};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="v72wjjzip"/><path class="j8_xnntzf"/><path class="lldvcynzt"/><path class="i6gyrgb-l"/><path class="ohxlw9b4m"/>`,
		"fallback": "flag:sh-1x1",
	});
}

export default Component;
