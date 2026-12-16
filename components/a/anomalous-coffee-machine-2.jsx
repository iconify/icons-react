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
		"content": `<style>.cpk0fnbgt {
  cx: 24px;
  cy: 24px;
  r: 21.5px;
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.m9vpy49ri {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M26.595 17.113a.52.52 0 0 1 .447.321c1.17 3.058-1.323 7.103-5.73 9.181c-4.084 1.926-8.425 1.51-10.324-.829c-.275-.338-.012-.838.424-.843c7.668-.082 5.094-8.616 15.183-7.83");
}

.s42g273dy {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M35.503 18.72c.183-.07.4-.037.542.098c2.375 2.254 1.87 6.978-1.21 10.754c-2.854 3.5-6.95 4.996-9.672 3.705c-.394-.186-.373-.75.019-.943c6.882-3.381.88-9.97 10.32-13.613m-9.612-1.649c-9.522-.35-6.86 8.246-15.12 7.86a.52.52 0 0 1-.462-.324c-1.162-3.057 1.33-7.095 5.733-9.171c4.043-1.907 8.339-1.518 10.267.76a.528.528 0 0 1-.418.875");
}

.yrrcwhzso {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M27.276 19.764c2.532-1.998 5.457-2.7 7.573-1.747a.529.529 0 0 1-.002.972a10 10 0 0 0-.772.366c-.123.064-.247.12-.36.19c-.114.063-.229.125-.335.186q-.331.196-.624.397c-.097.068-.186.134-.283.202c-.51.377-.926.77-1.272 1.176c-.056.06-.104.119-.15.186q-.147.165-.265.35c-.053.076-.106.152-.151.228c-.25.38-.442.758-.599 1.147a7.5 7.5 0 0 0-.334.94q-.06.16-.092.326q-.1.358-.174.71c-.331 1.468-.51 2.942-1.254 4.258c-.076.139-.16.28-.253.414q-.138.213-.304.407a5.5 5.5 0 0 1-.758.773a8 8 0 0 1-.462.368q-.031.02-.073.055c-.151.094-.3.197-.46.292c-.09.058-.19.11-.287.17a11 11 0 0 1-.988.47a.51.51 0 0 1-.554-.093c-1.6-1.531-1.89-4.178-.948-6.904");
}
</style><path class="yrrcwhzso"/><path class="s42g273dy"/><path class="m9vpy49ri"/><circle class="cpk0fnbgt"/>`,
		"fallback": "arcticons:anomalous-coffee-machine-2",
	});
}

export default Component;
