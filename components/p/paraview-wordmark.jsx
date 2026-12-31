import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/d5kwracmm.css';
import '../../css/a/a37dvjbxl.css';
import '../../css/l/l25vl-b9b.css';
import '../../css/t/tk7nb3bhw.css';

const viewBox = {"width":128,"height":128};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="d5kwracmm"/><path class="a37dvjbxl"/><path class="l25vl-b9b"/><path class="tk7nb3bhw"/>`,
		"fallback": "devicon:paraview-wordmark",
	});
}

export default Component;
