import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/f/fty554bra.css';
import '../../css/z/zat3ribfz.css';
import '../../css/z/zsqzfwbcd.css';
import '../../css/l/lh_sr7qfy.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="fty554bra"/><line x1="8" x2="8" y1="12.5" y2="20.75"/><line x1="16" x2="16" y1="12.5" y2="20.75"/><path class="zat3ribfz"/><circle class="zsqzfwbcd"/><path class="lh_sr7qfy"/></g>`,
		"fallback": "nodo:school",
	});
}

export default Component;
