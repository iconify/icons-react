import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/jx0p4fbya.css';
import '../../css/v/vcbykshbt.css';
import '../../css/f/f_kxisbsf.css';
import '../../css/l/l21m9hbui.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="jx0p4fbya"><path class="vcbykshbt"/><path class="f_kxisbsf"/><path class="l21m9hbui"/></g>`,
		"fallback": "biskit:mail-star",
	});
}

export default Component;
