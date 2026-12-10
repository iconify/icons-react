import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/g/g3bd6ccny.css';
import '../../css/b/birsl5vxv.css';
import '../../css/s/sr7ctg7zt.css';
import '../../css/c/csj6j6pyp.css';
import '../../css/v/vdg34eb_o.css';
import '../../css/x/xdwecybfz.css';

const viewBox = {"width":512,"height":512};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="g3bd6ccny"/><path class="birsl5vxv"/><path class="sr7ctg7zt"/><path class="csj6j6pyp"/><path class="vdg34eb_o"/><path class="xdwecybfz"/>`,
		"fallback": "flag:bq-se-1x1",
	});
}

export default Component;
