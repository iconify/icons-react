import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/l/lgqlpybmf.css';
import '../../css/f/fjv716blk.css';
import '../../css/g/gkjl5wkpu.css';
import '../../css/l/l72qr0x5w.css';
import '../../css/o/oazew5bxx.css';
import '../../css/k/kh4ujebfe.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="lgqlpybmf"/><path class="fjv716blk"/><path class="gkjl5wkpu"/><path class="l72qr0x5w"/><path class="oazew5bxx"/><path class="kh4ujebfe"/></g>`,
		"fallback": "kineticons:arrow-down-from-line-duotone",
	});
}

export default Component;
