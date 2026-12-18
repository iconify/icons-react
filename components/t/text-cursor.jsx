import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/t/ten9jlb4z.css';
import '../../css/v/vlbtgbbxk.css';
import '../../css/l/l7bia5acn.css';
import '../../css/z/zrnmzybnf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="ten9jlb4z"/><path class="vlbtgbbxk"/><path class="l7bia5acn"/><path class="zrnmzybnf"/></g>`,
		"fallback": "biskit:text-cursor",
	});
}

export default Component;
