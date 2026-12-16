import { Icon } from '@iconify/css-react';
import { createElement } from 'react';

const viewBox = {"width":48,"height":48};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<style>.v82fei1ng {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M21.386 14.773h5.005v17.954h-5.005z");
}

.vgmmwxbio {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M12.977 8.045h21.824v6.728H12.977zm6.698-3.295h8.428v3.295h-8.428zm0 34.705h8.428v3.295h-8.428zm-6.698-6.728h21.824v6.728H12.977z");
}
</style><path class="vgmmwxbio"/><path class="v82fei1ng"/>`,
		"fallback": "arcticons:stronger",
	});
}

export default Component;
