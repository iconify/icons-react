import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/n/ng0yuw1gk.css';
import '../../css/b/b31pp6klw.css';
import '../../css/f/f0o2kxb_j.css';
import '../../css/t/tfwklnb4k.css';
import '../../css/b/bpnpvac6w.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="ng0yuw1gk"/><rect class="b31pp6klw"/><path class="f0o2kxb_j"/><circle class="tfwklnb4k"/><circle class="bpnpvac6w"/></g>`,
		"fallback": "nodo:potion",
	});
}

export default Component;
