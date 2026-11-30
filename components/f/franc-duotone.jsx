import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/a/awhyjc_gv.css';
import '../../css/s/shlbd2bbb.css';
import '../../css/m/mk_njdh2g.css';
import '../../css/m/mrlnlqbyo.css';
import '../../css/z/z5ppn0vso.css';
import '../../css/t/t-ezw9csu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="awhyjc_gv"/><path class="shlbd2bbb"/><path class="mk_njdh2g"/><path class="mrlnlqbyo"/><path class="z5ppn0vso"/><path class="t-ezw9csu"/></g>`,
		"fallback": "kineticons:franc-duotone",
	});
}

export default Component;
