import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/t_2lkqbxb.css';
import '../../css/o/o6jlpcb5n.css';
import '../../css/i/itf29iwhn.css';
import '../../css/j/jqe29e9zu.css';
import '../../css/q/qeh39ybml.css';
import '../../css/g/gmwf64byv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="t_2lkqbxb"><path class="o6jlpcb5n wm-shadow"/><path class="itf29iwhn"/><path class="jqe29e9zu"/><path class="qeh39ybml"/><path class="gmwf64byv wm-deco"/></g>`,
		"fallback": "withicons-sticker:pretzel",
	});
}

export default Component;
