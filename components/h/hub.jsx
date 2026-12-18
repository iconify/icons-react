import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/z/zufhtjckp.css';
import '../../css/k/k5cuun4bu.css';
import '../../css/b/b6wryubcf.css';
import '../../css/c/cxx_ucbtu.css';
import '../../css/k/krjpwcbik.css';
import '../../css/f/f1zung1nr.css';
import '../../css/i/irgw4ubmp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><circle class="zufhtjckp"/><circle class="k5cuun4bu"/><path class="b6wryubcf"/><circle class="cxx_ucbtu"/><circle class="krjpwcbik"/><circle class="f1zung1nr"/><circle class="irgw4ubmp"/></g>`,
		"fallback": "nodo:hub",
	});
}

export default Component;
