import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/h/hwi-7ig_p.css';
import '../../css/j/j-84pdbzq.css';
import '../../css/s/scyboq55f.css';
import '../../css/y/y18rdwb6w.css';
import '../../css/x/xzcas6bio.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="hwi-7ig_p"/><line x1="5.07" x2="4.36" y1="11.43" y2="12.14"/><line x1="3.75" x2="2.75" y1="8.25" y2="8.25"/><line x1="5.07" x2="4.36" y1="5.07" y2="4.36"/><line x1="8.25" x2="8.25" y1="3.75" y2="2.75"/><line x1="11.43" x2="12.14" y1="5.07" y2="4.36"/><path class="j-84pdbzq"/><circle class="scyboq55f"/><circle class="y18rdwb6w"/><circle class="xzcas6bio"/></g>`,
		"fallback": "nodo:cloud-sun-snow",
	});
}

export default Component;
