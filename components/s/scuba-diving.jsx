import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/b/b0vp9dbkw.css';
import '../../css/z/zez6z6blq.css';
import '../../css/c/cvcmo0bal.css';
import '../../css/z/zv7tzxi7x.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><circle class="b0vp9dbkw"/><path class="zez6z6blq"/><circle class="cvcmo0bal"/><path class="zv7tzxi7x"/><line x1="9" x2="7.25" y1="15" y2="18.5"/></g>`,
		"fallback": "nodo:scuba-diving",
	});
}

export default Component;
