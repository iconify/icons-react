import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/c/ciskmib3d.css';
import '../../css/d/dxon-mtqm.css';
import '../../css/k/krtj2vz9d.css';
import '../../css/g/gm4ptvwny.css';
import '../../css/b/bca2tvx5k.css';
import '../../css/j/jcriyjjjh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="ciskmib3d"/><path class="dxon-mtqm"/><path class="krtj2vz9d"/><path class="gm4ptvwny"/><path class="bca2tvx5k"/><path class="jcriyjjjh"/></g>`,
		"fallback": "biskit:contrast",
	});
}

export default Component;
