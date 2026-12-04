import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/r/rdi433b3z.css';
import '../../css/e/epu1fabsa.css';
import '../../css/g/g3kclxbfo.css';
import '../../css/f/f9vofpzts.css';
import '../../css/w/w6yfhes1b.css';
import '../../css/i/i3bmefb9e.css';
import '../../css/d/dcyeiabjf.css';
import '../../css/y/ywotkuacf.css';

const viewBox = {"width":833.44,"height":468.75};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="rdi433b3z"/><rect class="epu1fabsa"/><rect class="g3kclxbfo"/><rect class="f9vofpzts"/><rect class="w6yfhes1b"/><path class="i3bmefb9e"/><circle class="dcyeiabjf"/><path class="ywotkuacf"/>`,
		"fallback": "thesvg-color:gopro",
	});
}

export default Component;
