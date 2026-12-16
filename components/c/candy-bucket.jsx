import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/sv7ay2bxn.css';
import '../../css/w/w2i6b53ls.css';
import '../../css/g/gl4oxsgtk.css';
import '../../css/e/eeadinbyy.css';
import '../../css/z/zhvknfbyv.css';
import '../../css/r/rcrla2beq.css';
import '../../css/s/s1wv97bdj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="sv7ay2bxn"><path class="w2i6b53ls wm-shadow"/><path class="gl4oxsgtk wm-shadow"/><path class="eeadinbyy"/><path class="zhvknfbyv"/><path class="rcrla2beq"/><path class="s1wv97bdj"/></g>`,
		"fallback": "withicons-brutal:candy-bucket",
	});
}

export default Component;
