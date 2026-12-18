import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/y/y9tr6bcfx.css';
import '../../css/z/zx2v03b_w.css';
import '../../css/u/u0gi1gb-f.css';
import '../../css/k/kht-syynj.css';
import '../../css/r/rw5uad2vn.css';
import '../../css/e/elyh9ezqa.css';
import '../../css/r/rz9r8db2k.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="y9tr6bcfx"><path class="zx2v03b_w"/><path class="u0gi1gb-f"/><path class="kht-syynj"/><path class="rw5uad2vn"/><path class="elyh9ezqa"/><path class="rz9r8db2k"/></g>`,
		"fallback": "biskit:emoji-sleeping",
	});
}

export default Component;
