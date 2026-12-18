import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/n/nengmbb3r.css';
import '../../css/p/p_zol0b5y.css';
import '../../css/k/kxk-ttbuc.css';
import '../../css/f/fsftuqbsi.css';
import '../../css/f/f7r42znre.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="nengmbb3r"/><circle class="p_zol0b5y"/><circle class="kxk-ttbuc"/><path class="fsftuqbsi"/><rect class="f7r42znre"/><line x1="7" x2="7" y1="2.75" y2="21.25"/><line x1="17" x2="17" y1="2.75" y2="21.25"/></g>`,
		"fallback": "nodo:zoo",
	});
}

export default Component;
