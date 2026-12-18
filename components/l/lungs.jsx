import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/s/spnw-53np.css';
import '../../css/e/entbd8bhk.css';
import '../../css/r/rgzpfyb5h.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="spnw-53np"/><path class="entbd8bhk"/><path class="rgzpfyb5h"/></g>`,
		"fallback": "kubai-line:lungs",
	});
}

export default Component;
