import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/y/y9tr6bcfx.css';
import '../../css/a/a7v2xybva.css';
import '../../css/n/nzxea3q4x.css';
import '../../css/b/bvwgj6brg.css';
import '../../css/g/go66g8blf.css';
import '../../css/j/jupaifqnq.css';
import '../../css/p/pr95f4bmj.css';
import '../../css/g/gfzazonwp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="y9tr6bcfx"><path class="a7v2xybva"/><path class="nzxea3q4x"/><path class="bvwgj6brg"/><path class="go66g8blf"/><path class="jupaifqnq"/><path class="pr95f4bmj"/><path class="gfzazonwp"/></g>`,
		"fallback": "biskit:cloud-connect",
	});
}

export default Component;
