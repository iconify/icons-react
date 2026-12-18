import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/n/nvif07b4t.css';
import '../../css/n/no_6v3b8t.css';
import '../../css/b/b3a858gct.css';
import '../../css/l/lihutcbpk.css';
import '../../css/h/hi36oub3t.css';
import '../../css/e/efpiyaclz.css';
import '../../css/c/cusfigbir.css';
import '../../css/b/bdywjzbwo.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><circle class="nvif07b4t"/><path class="no_6v3b8t"/><circle class="b3a858gct"/><circle class="lihutcbpk"/><circle class="hi36oub3t"/><circle class="efpiyaclz"/><circle class="cusfigbir"/><circle class="bdywjzbwo"/></g>`,
		"fallback": "nodo:background-blur",
	});
}

export default Component;
