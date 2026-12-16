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
		"content": `<style>.apikt9bua {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M15.664 28.175c.664-2.476 4.48-4.85 7.731-4.85m1.168 11.565c3.842-6.598 7.002-13.467-.04-24.39");
}

.cpk0fnbgt {
  cx: 24px;
  cy: 24px;
  r: 21.5px;
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.jurjucnjp {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M21.944 38.877c2.752-4.867 8.07-9.087 16.552-9.074");
}

.l25wfnble {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M32.966 30.466c2.302-2.603 3.238-5.611 3.116-9.34M24.563 34.89C12.965 34.89 9.5 30.68 9.5 24.068");
}

.osot8ybak {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M16.235 33.816c-3.428-8.845 6.599-12.963-2.205-19.811");
}

.z8tvddbsj {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M28.566 20.557c.27-3.004.83-8.24 5.89-8.24");
}
</style><path class="jurjucnjp"/><path class="l25wfnble"/><path class="osot8ybak"/><path class="apikt9bua"/><path class="z8tvddbsj"/><circle class="cpk0fnbgt"/>`,
		"fallback": "arcticons:vscodium",
	});
}

export default Component;
