import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/r/ra34vqbxo.css';
import '../../css/i/iyt1-02gz.css';
import '../../css/f/fkmfo96zr.css';
import '../../css/m/my7awub1k.css';
import '../../css/m/myxkroo7o.css';
import '../../css/g/g0y1fdd3b.css';
import '../../css/f/fbwoqnbig.css';
import '../../css/n/nmszdnbbz.css';
import '../../css/z/z8fss-bpf.css';
import '../../css/z/zdv-azbbz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="ra34vqbxo"/><path class="iyt1-02gz"/><path class="fkmfo96zr"/><path class="my7awub1k"/><path class="myxkroo7o"/><path class="g0y1fdd3b"/><path class="fbwoqnbig"/><path class="nmszdnbbz"/><path class="z8fss-bpf"/><path class="zdv-azbbz"/></g>`,
		"fallback": "kineticons:grab-duotone",
	});
}

export default Component;
